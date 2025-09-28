import { $, browser, expect } from '@wdio/globals'
import HomeWorkPages from '../pages/HomeWork.pages'
describe.skip ("Home tasks", () => {
    it("Home task 1", async () => {
        const second = 1000
        const apiSelector = await $('//a[@href="/docs/api" and @class="navbar__item navbar__link"]')
        const textIntroduction = await $('//h1[contains(text(),Introduction)]')
        const breadcrumbsIntroduction = await $('//span[@class="breadcrumbs__link"]')
        const urlWebDriver = await $('//a[@href="/docs/api/webdriver"]')
        const search = await $('//span[@class="DocSearch-Button-Placeholder"]')
        const searchInput = await $('//input[@id="docsearch-input"]')
        const clearCross = await $('//button[@type="reset" and @class="DocSearch-Reset"]')
        await browser.url("https://webdriver.io/")
        await browser.maximizeWindow()
        await browser.pause(1 * second)
        await apiSelector.click()
        await browser.pause(1 * second)
        await browser.getUrl()
        await expect(browser).toHaveUrl("https://webdriver.io/docs/api")
        await expect(textIntroduction).toHaveText("Introduction")
        await expect(breadcrumbsIntroduction).toHaveText("Introduction")
        await expect(urlWebDriver).toHaveAttribute("href", "/docs/api/webdriver")
        await browser.pause(1 * second)
        await search.click()
        await searchInput.setValue("All is done")
        await browser.pause(2 * second)
        await clearCross.click()
        await searchInput.setValue("All is done")
        await browser.pause(1 * second)
        await searchInput.setValue("")
    });
    it("Home task 2", async () => {
        const second = 1000
        const apiSelector = await $('//a[@href="/docs/api" and @class="navbar__item navbar__link"]')
        const blogFooterLink = await $('//a[@href="/blog" and @class="footer__link-item"]')
        const buttonNext = await $('//a[@class="pagination-nav__link pagination-nav__link--next"]')
        const selectorWebProtocol = '//h2[@id="webdriver-protocol"]'
        await browser. url("https://webdriver.io/")
        await browser.maximizeWindow()
        await browser.pause(1 * second)
        await apiSelector.click()
        await blogFooterLink.scrollIntoView()
        const isDisplayedBlog = await blogFooterLink.isDisplayed()
        console.log("Blog displayed? " + isDisplayedBlog)
        const isDisplayedButtonNext = await buttonNext.isDisplayed()
        console.log("Blog displayed? " + isDisplayedButtonNext)
        const isClickableButtonNext = await buttonNext.isClickable()
        console.log("Blog Clickable? " + isClickableButtonNext)
        const htmlbuttonNext = await buttonNext.getHTML()
        console.log("HTML Button Next " + htmlbuttonNext)
        await buttonNext.click()
        await browser.waitUntil(async () => {
            return $(selectorWebProtocol).isDisplayed()
        }, 5000, "Text is not displayed")
    });
    it("Home task 4", async () => {
        await browser. url("https://dou.ua/")
        HomeWorkPages.kvartal()
        HomeWorkPages.searchButClicable()
        HomeWorkPages.fastMoveDisplayed()
        HomeWorkPages.gameDefClick()
        HomeWorkPages.checkText()
        })
    });