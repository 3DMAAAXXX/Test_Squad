class EnterprisePage{
    get trialButton () {return $('//a[@data-ref="hero-primary-action-3ctc8Gu0mjiIhwW3nxsjNf"]')}

    async trialButClick(){
        await this.trialButton.waitForDisplayed({timeout:5000})
        await this.trialButton.click()
    }
}

export default new EnterprisePage()