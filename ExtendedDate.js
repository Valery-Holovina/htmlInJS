
/**
 * ExtendedDate class create
 * @class
 */
export class ExtendedDate extends Date{
    /**
     * make month as Text
     * getTextDate()
     * @return {string} 'text'
     */
    getTextDate(){
        const months = ['січня', "лютого", "березня", "квітня",
            "травня", "червня", "липня",
            "серпня",'вересня',"жовтня",
             "листопада", "грудня"]
             return `${this.getDate()} ${months[this.getMonth()]}`
    }
    /**
     * check if future or past
     */
    isFutureOrP(){
        const now = new Date();
        return this.setHours(0,0,0,0) >= now.setHours(0,0,0,0)
    }
    /**
     * check if year is leap year
     * @return {boolean}
     */
    isLeapYear() {
        const year = this.getFullYear();
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    }

    /**
     * get next date
     * @return {ExtendedDate}
     */
    getNextDate() {
        const next = new ExtendedDate(this);
        next.setDate(this.getDate() + 1);
        return next;
    }

}