import { Text, View } from 'react-native';

export default function ProfileScreen(): React.ReactElement {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text>
        Optional account sign-in (OIDC + PKCE) ships in Milestone 1 (master prompt #38). You are
        currently browsing as a guest.
      </Text>
    </View>
  );
}
