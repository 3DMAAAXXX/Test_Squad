import assert from 'assert/strict'

// lesson 2
describe.skip ("Webdriverio main page", () => {
    it("should have correct title", async () => {
        await browser. url("https://webdriver.io/");
        const title = await browser.getTitle()
        console.log(title);
        await expect(browser).toHaveTitle('WebdriverIO · Next-gen browser and mobile automation test framework for Node.js | WebdriverIO' )
        })
        // lesson 3
    it("should show addValue command", async () => {
        await browser.url('https://the-internet.herokuapp.com/login');
            let input = await $("#username")
            await input.addValue("hello")
            await browser.pause(2000)
            await input.addValue(123)
            await browser.pause(2000)
            await expect(input).toHaveValue("hello123")
    });
    // lesson 4
    it("should show setValue command", async () => {
        await browser.url(`https://the-internet.herokuapp.com/login`);
        
        let input = await $("#username");
        await input.setValue("hello");
        await input.setValue("world");
        await browser.pause(2000);
        
        console.log(await input.getValue());
        await expect(input).toHaveValue("world");
        });
    it("should show click command", async () => {
        await browser.url(`https://the-internet.herokuapp.com/login`);
    
        let loginButton = await $('.radius')
        await browser.pause(2000)
        await loginButton.click()
        await browser.pause(4000)
    
        let inputUsername = await $("#username")
        await inputUsername.addValue("tomsmith")
        await browser.pause(2000)
    
        let inputPassword = await $("#password")
        await inputPassword.addValue("SuperSecretPassword!")
        await browser.pause(2000)
    
        await loginButton.click()
        await browser.pause(4000)
    });
    //lesson 6
    it("should show getAttribute command", async () => {
        await browser.url(`https://dou.ua/search`);
    
        let inputSearch = await $('#gsc-i-id1');
        let attr = await inputSearch.getAttribute("aria-label")
        console.log("Placeholder attribute is: " + attr) // outputs: шукати
    
        await inputSearch.setValue("Cat")
        attr = await inputSearch.getValue()
        await browser.pause(2000)
        console.log("Value attribute is: " + attr) // outputs: Cat
    });
    //lesson 7
    it("should show getLocation command", async () => {
        await browser.url('https://dou.ua');
    
        let inputSearch = await $('#txtGlobalSearch')
        let location = await inputSearch.getLocation()
        console.log("Location is: " + location) // outputs: x, y
    
        let xLocation = await inputSearch.getLocation("x")
        console.log("Location by x is: " + xLocation) // outputs: x
    
    });
    
    it("should show getText command", async () => {
        await browser.url('https://webdriver.io');
    
        let subtitle = await $('.hero__subtitle')
        console.log("Subtitle text is: " + await subtitle.getText()) // outputs: Next-gen browser...
    
    });
    //lesson 9
    it("should show if an element is clickable", async () => {
        await browser.url(`https://webdriver.io`);
    
        const blogButton = await $('.button[href="/docs/gettingstarted"]');
        let clickable = await blogButton.isClickable()
        console.log("Is clickable: " + clickable) // outputs: true
    });
    it("should show if an element is displayed", async () => {
        await browser.url(`https://webdriver.io`);
    
        const blogButton = await $('.button[href="/docs/gettingstarted"]');
        let displayed = await blogButton.isDisplayed()
        console.log("Is displayed: " + displayed) // outputs: true
    });
    it("should show if an element is visible", async () => {
        await browser.url(`https://webdriver.io`);
    
        const blogButton = await $('.button[href="/docs/gettingstarted"]');
        let displayedInViewport = await blogButton.isDisplayedInViewport()
        console.log("Is blog button displayed in viewport: " + displayedInViewport) // outputs: true // непрацює
    });
    // lesson 10
    it("should show if an element is enabled", async () => {
        await browser.url(`https://webdriver.io`);
    
        const getStartedButton = await $('.button[href="/docs/gettingstarted"]')
        let isEnabled = await getStartedButton.isEnabled()
        console.log("Is get started button enabled: " + isEnabled) // outputs: true
    });
    
    it("should show if an element is focused", async () => {
        await browser.url(`https://webdriver.io`);
    
        const getStartedButton = await $('.button[href="/docs/gettingstarted"]')
        let isFocused = await getStartedButton.isFocused()
        console.log("Is get started button focused before click: " + isFocused) // outputs: false
        await browser.pause(2000)
        await getStartedButton.click()
        console.log("Is get started button focused after click: " + isFocused) // outputs: true
        await browser.pause(2000)
    });
    it("should show movement to element action", async () => {
        await browser.url(`https://webdriver.io`);
    
        const getStartedLink = await $('.footer__link-item[href="/docs/gettingstarted"]')
        await browser.pause(2000)
        await getStartedLink.scrollIntoView()
        await browser.pause(2000)
    });
    //lesson 11
    it("should show save screenshot command", async () => {
        await browser.url('https://webdriver.io');
      
        const getStartedLink = await $('.footer__link-item[href="/docs/gettingstarted"]');
        await browser.pause(2000)
        await getStartedLink.scrollIntoView()
        await browser.pause(2000)
        await getStartedLink.saveScreenshot('linkScreenshot.png')
      });
      
    it("should switch to another window", async () => {
        await browser.url('https://webdriver.io');
      
        await browser.newWindow('https://google.com');
        await browser.pause(2000)
      
        await browser.switchWindow('https://webdriver.io');
        await browser.pause(2000)
      });
      //lesson 12
    it("should show waitUntil command", async () => {
        await browser.url(`https://webdriver.io`);
    
        await browser.waitUntil(async () => {
            return $('.button[href="/docs/gettingstarted"]').isDisplayed();
        }, 5000, "Button is not displayed")
    });
    
    it("should get html for certain elements", async () => {
        await browser.url(`https://webdriver.io`);
    
        const outerHTML = $('.dropdown_menu').getHTML()
        console.log("outerHTML : " + outerHTML)
    
        const innerHTML = $('.dropdown_menu').getHTML(false)
        console.log("innerHTML : " + innerHTML)
    });
    //lesson 16
    it("assert", async () => {
   
        assert(1 === 1, "1 not equal 1")
        assert(1 === "hello", "1 not equal hello")
    });
});