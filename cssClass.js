/**
 * Class Css styles
 * @class
 */
export class CssClass{
    /**
     * @param {string} className - name
     * @param {object} styles - array of styles
     * @param {string} styleType
     */


    constructor(styleType,className){
        this.styleType = styleType 
        this.className = className;
        this.styles = {}
    }

    /**
     * method to set style
     * @param {string} property - name of style
     * @param {object} value - value of style
     */

     setStyle(property,value){
        this.styles[property] = value;
    }
    /**
     * delete style
     * need name of property
     */
    removeStyle(property){
        delete this.styles[property];
    }

    /**
     * getCss()
     */
    getCss(){
        //tells that it is object
        let styleStr = Object.entries(this.styles).map(([k,v]) => `${k}: ${v};`).join('\n')
        return `${this.styleType}${this.className} {\n ${styleStr} \n}`
        /**
         *    // form style line
        let styleStr = '';
        for (let property in this.styles) {
            styleStr += `${property}:${this.styles[property]};`; // style = "color: red";
            
        }
         */
    }

}