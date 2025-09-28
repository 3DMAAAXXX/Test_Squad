import assert from "assert/strict"

class HomeWorkPages {
    get salary () { return $('//a[@href="https://jobs.dou.ua/salaries/"]')}
    get kvartalText () {return $('I Квартиль')}
    get job () {return $('//a[@class="sel"]')}
    get searchBut () {return $('//input[@type="submit"]')}
    get fastMove () {return $('//div[@class="example"]')}
    get gameDef () {return $('//a[@title="GameDev"]')}
    get technikalState () {return $('//a[@href="https://dou.ua/forums/tags/tech/?from=fptech"]')}
    get blogs () {return $('href="https://dou.ua/forums/blogs/?from=fpcol"')}
    get popular () {return $('//a[@href="https://dou.ua/forums/?from=fptopics"]')}

    async kvartal () {
        await this.salary.click()
        await assert("I Квартиль" == this.kvartalText)
    }

    async searchButClicable (){
        await this.job.click()
        await assert(true === this.searchBut.isDisplayed())
        await this.searchBut.click()
    }

    async fastMoveDisplayed (){
        await assert(true === this.fastMove.isDisplayed())
    }

    async gameDefClick(){
        await this.gameDef.click()
    }

    async checkText(){
        await assert('Технічні статті'===this.technikalState.getText())
        await assert('Блоги'===this.blogs.getText())
        await assert('Популярне на форумі'===this.popular.getText())
    }
}

export default new HomeWorkPages()