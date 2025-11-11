/**
 * class of html document
 */

export class HtmlBlock{
    // array of style collection
    // as object class htmlElement html element

    constructor(){
        this.styles = []
        this.root = null;
    }
    /**
     * add to class Css 
     */
    addCssClass(cssClass){
        this.styles.push(cssClass)
    }
    /**
     * set root element
     */
    setRootItem(elem){
        this.root = elem;
    }

    //style inside bodys
    getCode(){
        let cssCode = '';
        for (let i = 0; i<this.styles.length; i++) {
            cssCode += this.styles[i].getCss()+`\n\n`;
            
        }
        let htmlCode = this.root.getHtml();
        return`<style>\n${cssCode}\n</style> \n ${htmlCode} `
    }

    //separate
    getHead() {
        let cssCode = '';
        for (let i = 0; i < this.styles.length; i++) {
            cssCode += this.styles[i].getCss() + `\n\n`;
        }
        return `<head>\n<style>\n${cssCode}</style>\n</head>`;
    }

   
    getBody() {
        if (!this.root) return '<body></body>';
        return `<body>\n${this.root.getHtml()}\n</body>`;
    }

   
    getFullHtml() {
        return `<!DOCTYPE html>\n<html lang="en">\n${this.getHead()}\n${this.getBody()}\n</html>`;
    }
}