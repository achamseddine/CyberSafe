import { HttpException, HttpStatus } from '@nestjs/common';
import type { ArgumentsHost } from '@nestjs/common';
import { AllExceptionsFilter } from './all-exceptions.filter';

function createHost(requestId: string) {
  const json = jest.fn();
  const status = jest.fn().mockReturnValue({ json });
  const response = { status };
  const request = { requestId, originalUrl: '/api/v1/analyses' };
  const host = {
    switchToHttp: () => ({
      getResponse: () => response,
      getRequest: () => request,
    }),
  } as unknown as ArgumentsHost;
  return { host, status, json };
}

describe('AllExceptionsFilter', () => {
  it('never leaks the raw error message for unexpected errors', () => {
    const filter = new AllExceptionsFilter();
    const { host, status, json } = createHost('req-1');

    filter.catch(new Error('password=hunter2 leaked from provider'), host);

    expect(status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(json).toHaveBeenCalledWith({
      requestId: 'req-1',
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred.',
    });
  });

  it('surfaces the validation message for a known HttpException', () => {
    const filter = new AllExceptionsFilter();
    const { host, status, json } = createHost('req-2');

    filter.catch(new HttpException('locale is required', HttpStatus.BAD_REQUEST), host);

    expect(status).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
    expect(json).toHaveBeenCalledWith({
      requestId: 'req-2',
      code: 'BAD_REQUEST',
      message: 'locale is required',
    });
  });
});
