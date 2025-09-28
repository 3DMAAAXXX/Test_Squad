import assert from "assert/strict"

class SearchPage{
    get searchResult(){return $$('//em')[0]}

    async checkResult(text){
        assert(text === await this.searchResult.getText())
    }
}

export default new SearchPage()