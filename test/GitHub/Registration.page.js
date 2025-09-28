

class RegistrationPage{
    get emailInput(){return $('//input[@id="email"]')}
    get paswordInput(){return $('//input[@id="password"]')}
    get loginInput(){return $('//input[@id="login"]')}
    get regionButton(){return $('//select-panel[@data-interaction-subject="select-panel"]')}
    get dropListRegion(){return $('//span[contains(text(),"Brazil") and @class="ActionListItem-label"]')}
    get checkBox(){return $('//input[@type="checkbox" and @class="FormControl-checkbox"]')}

    async emailFill(){
        await this.emailInput.setValue('qwerty@say.gmail')
    }
    async paswwordFill(){
        await this.paswordInput.setValue('SuPeRpAsWwOrD1234!')
    }
    async loginFill(){
        await this.loginInput.setValue('Qwert_Grigor')
    }
    async chooseRegion(){
        await this.regionButton.waitForClickable({timeout:5000})
        await this.regionButton.click()
        await this.dropListRegion.waitForClickable({timeout:5000})
        await this.dropListRegion.click()
    }
    async checkBoxClick(){
        await this.checkBox.waitForClickable({timeout:5000})
        await this.checkBox.click()
    }
}

export default new RegistrationPage()