import MainPage from "../GitHub/Main.page"
import RegistrationPage from "../GitHub/Registration.page"
import EnterprisePage from "../GitHub/Enterprise.page"
import NewsLetterPage from "../GitHub/NewsLetter.page"
import SearchPage from "../GitHub/Search.page"
import PricingPage from "../GitHub/Pricing.page"

const searchText = "arc"

describe("FinalTest",() =>{
    beforeEach(async()=>{
        browser.url('https://github.com/')
        browser.maximizeWindow()
    })
    it("Registration", async () =>{
        await MainPage.signUpButClick()
        await RegistrationPage.emailFill()
        await RegistrationPage.paswwordFill()    
        await RegistrationPage.loginFill()
        await RegistrationPage.chooseRegion()
        await RegistrationPage.checkBoxClick()
    })
    it("Enterprise", async () =>{
        await MainPage.moveToEnterprise()
        await browser.pause(2000)
        await EnterprisePage.trialButClick()
    })
    it("Subscribe", async ()=>{
        await MainPage.subscribeButClick()
        await NewsLetterPage.checkURL()
        await NewsLetterPage.subscribeTextIsExisting()
        await NewsLetterPage.fillEmailInput()
        await NewsLetterPage.selectCountry()
        await NewsLetterPage.checkBoxClick()
        await NewsLetterPage.subscribeButClick()
        await NewsLetterPage.thanksTextDisplayed()
    })
    it('Search', async ()=>{
        await MainPage.fillSearch(searchText)
        await SearchPage.checkResult(searchText)
    })
    it('Pricing', async ()=>{
        await MainPage.pricingLinkClick()
        await PricingPage.copylotTextDisplayed()
        await PricingPage.featureLinkClick()
        await PricingPage.featureTitleExist()
    })
})