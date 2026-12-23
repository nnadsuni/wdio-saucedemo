// Sauce Demo prints this password on its own login page.
const PASSWORD = 'secret_sauce';

class LoginPage {
  get username() { return $('[data-test="username"]'); }
  get password() { return $('[data-test="password"]'); }
  get submit() { return $('[data-test="login-button"]'); }
  get error() { return $('[data-test="error"]'); }

  open() {
    return browser.url('/');
  }

  async login(user) {
    await this.username.setValue(user);
    await this.password.setValue(PASSWORD);
    await this.submit.click();
  }
}

export const loginPage = new LoginPage();
