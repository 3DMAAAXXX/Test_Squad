class MainPage{
    get signUpBut () {return $('//a[@href="/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F&source=header-home"]')}
    get solutionsMenu (){return $('//button[@class="HeaderMenu-link border-0 width-full width-lg-auto px-0 px-lg-2 py-lg-2 no-wrap d-flex flex-items-center flex-justify-between js-details-target" and contains(text(),"Solutions")]')}
    get enterpriseInList (){return $('//a[@href="https://github.com/enterprise"]')}
    get subscribeBut (){return $('//a[@href="https://resources.github.com/newsletter/"]')}
    get searchInputNotActive(){return $('//span[@class="flex-1"]')}
    get searchInputActive(){return $('//input[@name="query-builder-test"]')}
    get pricingLink(){return $('//a[@href="https://github.com/pricing"]')}

    async signUpButClick(){
        await this.signUpBut.waitForClickable({timeout:5000})
        await this.signUpBut.click()
    }

    async moveToEnterprise(){
        await this.solutionsMenu.waitForClickable({timeout:5000})
        await this.solutionsMenu.click()
        await this.enterpriseInList.waitForDisplayed({timeout:5000})
        await this.enterpriseInList.waitForClickable({timeout:5000})
        await this.enterpriseInList.click()
    }
    async subscribeButClick() {
        await this.subscribeBut.waitForDisplayed({ timeout: 5000 })
        await this.subscribeBut.scrollIntoView()
        await this.subscribeBut.waitForClickable({ timeout: 5000 })
        await this.subscribeBut.click();
    }
    async fillSearch(text){
        await this.searchInputNotActive.waitForClickable({timeout:5000})
        await this.searchInputNotActive.click()
        await this.searchInputActive.waitForClickable({timeout:5000})
        await this.searchInputActive.setValue(text)
        await browser.keys("Enter")
    }
    async pricingLinkClick(){
        await this.pricingLink.waitForClickable({timeout:5000})
        await this.pricingLink.click()
    }
}

export default new MainPage()