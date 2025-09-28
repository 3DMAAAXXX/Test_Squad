class NewsLetterPage{
    get trialButton() {return $('//a[@data-ref="hero-primary-action-3ctc8Gu0mjiIhwW3nxsjNf"]')}
    get subscribeText(){return $('//h1[@id="hero-section-brand-heading"]')}
    get emailInput(){return $('//input[@name="emailAddress"]')}
    get countryDropList(){return $('//select[@name="country"]')}
    get chooseCountry(){return $('//option[@value="BR"]')}
    get checkBox(){return $('//input[@name="marketingEmailOptin1"]')}
    get subscribeBut(){return $('//button[@type="submit"]')}
    get thanksText(){return $('//h1[@id="hero-section-brand-heading"]')}

    async checkURL(){
        await expect(browser).toHaveUrl('https://resources.github.com/newsletter/')
    }

    async subscribeTextIsExisting(){
        await this.subscribeText.waitForExist({timeout:5000})
    }

    async fillEmailInput(){
        await this.emailInput.setValue("qwerty@say.gmail")
    }

    async selectCountry(){
        await this.countryDropList.selectByAttribute('value','BR')
    }

    async checkBoxClick(){
        await this.checkBox.waitForClickable({timeout:5000})
        await this.checkBox.click()
    }

    async subscribeButClick(){
        await this.subscribeBut.waitForClickable({timeout:5000})
        await this.subscribeBut.click()
    }
    async thanksTextDisplayed(){
        await this.thanksText.waitForDisplayed({ timeout: 5000 })
    }
}

export default new NewsLetterPage()