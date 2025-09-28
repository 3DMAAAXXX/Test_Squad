import assert from "assert/strict"

class PricingPage{
    get copylotText(){return $('//h1[@class="h2-mktg"]')}
    get featureLink(){return $('//a[@href="#compare-features"]')}
    get featureTitle(){return $('//h1[@class="h1"]')}

    async copylotTextDisplayed(){
        await this.copylotText.waitForDisplayed()
    }
    async featureLinkClick(){
        await this.featureLink.waitForDisplayed()
        await this.featureLink.scrollIntoView()
        await this.featureLink.waitForClickable()
        await this.featureLink.click()
    }
    async featureTitleExist(){
        await this.copylotText.waitForExist()
    }
}

export default new PricingPage()