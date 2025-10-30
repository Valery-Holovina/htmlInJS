/**
 * describes html element
 * @class
 */
export class HtmlElement{
    /**
     * @param {string} tagName tag name
     * @param {boolean} isSelfClosed tag open or closed
     * @param {string} textContent text content
     * @param {Object} attributes array arg
     * @param {Object} styles array style
     * @param {Array} children array of same tags
     */
    constructor(tagName,isSelfClosed,textContent){
        this.tagName = tagName || 'Div';
        this.isSelfClosed = isSelfClosed || false;
        this.textContent = textContent || '';
        this.attributes = {};
        this.styles = {};
        this.children = [];
    }
    /**
     * methods to set attribute
     * @param {string} name name of attribute src
     * @param {string} value value of attribute 'URL'
     * 
     */
    setAttribute(name,value){
        this.attributes[name] = value;

    }
    /**
     * methods to set styles
     * @param {string} property name of style
     * @param {string} value value of style
     * 
     */
    setStyle(property,value){
        this.styles[property] = value;
    }
    /**
     * метод додавання вкладкного елемента в кінець поточного
     * @param {Object class HtmlElement} childElement
     */
    appendChild(childElement){
        this.children.push(childElement)
    }
     /**
     * метод додавання вкладкного елемента в початок поточного
     * @param {Object class HtmlElement} childElement
     */
    prependChild(childElement){
        this.children.unshift(childElement)
    }
    /**
     * getHtml return html code
     * @return {string}
     */
    getHtml(){
        //form attribute line
        let attributeStr = ''
        for (let key in this.attributes) {
            attributeStr += `${key}="${this.attributes[key]}"`;
        }
        attributeStr = attributeStr.trim(); // will delete the last " "


        // form style line
        let styleStr = '';
        for (let property in this.styles) {
            styleStr += `${property}:${this.styles[property]};`; // style = "color: red";
            
        }
        styleStr = styleStr.trim();

        // if styles exist
        if(styleStr){
            attributeStr += (attributeStr? ' ': '') + `style ="${styleStr}"`;
        }

        // selfClosing tags
        if(this.isSelfClosed){
            return `<${this.tagName} ${attributeStr ? ' '+ attributeStr: ''} />`;
        }
        // блочний елемент
        // вкладені html elements
        let innerHtml = this.textContent;
        for (let child of this.children) {
            innerHtml += child.getHtml();
            
            
        }
        return `<${this.tagName} ${attributeStr ? ' '+ attributeStr: ''}>${innerHtml} </${this.tagName}>`;
    }

    }

