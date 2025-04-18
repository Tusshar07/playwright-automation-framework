const { loadEnv } = require('../utils/envLoader')
const env = loadEnv(process.env.ENV)
const { doClick, fillInput } = require('../utils/commonActions')

class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#username')
        this.passwordInput = page.locator('#password')
        this.loginButton = page.locator('button[id="submit"]')
        this.successMsg = page.locator('h1')
    }

    async navigate() {
        await this.page.goto(env.BASE_URL);
    }

    async login(username, password) {
        await fillInput(this.usernameInput, username)
        await fillInput(this.passwordInput, password)
        await doClick(this.loginButton)
    }

    async isLoginSuccessful() {
        return await this.successMsg.textContent()
    }
}

module.exports = { LoginPage }
