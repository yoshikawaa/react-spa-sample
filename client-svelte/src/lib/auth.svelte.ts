export interface UserInfo {
  username: string;
}

class AuthState {
  user = $state<UserInfo | null>(null);

  login(userInfo: UserInfo) {
    this.user = userInfo;
  }

  logout() {
    this.user = null;
  }
}

export const auth = new AuthState();
