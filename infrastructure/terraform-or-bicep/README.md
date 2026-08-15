# Infrastructure as code

Production cloud/hosting location is a product-owner decision that remains
open (master prompt #43). This directory is reserved for the Terraform or
Bicep modules that provision the chosen environment once that decision is
made. Local development uses `infrastructure/docker/docker-compose.yml`
instead and does not depend on anything in this directory.
