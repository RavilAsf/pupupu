import { defineStore } from "pinia";

export const useMyStore = defineStore('myStore', {
    state:() => ({
        isAuth : false,
        machines : []
    }),
    actions: {
        saveData(list) {
            this.machines = list
        }
    },
    getters: {
        calendarEvent(state){
            return state.machines.map(m => {
                if (!m.date) return null
                
                const parts = m.date.split('-')
                let year = +parts[0]
                let month = +parts[1]
                let day = +path[2]

                month+=2
                if (month > 12) { month -= 12; year++}
                const nextDate = `${year}-${month}-${day}`
                const diff = (nextDate()-nextDate())/86400000 
                const c = 'green'
                if (diff < 0) c = 'red'
                else if (diff < 5 ) c = '#ff9800'

                return {
                    id: m.serial,
                    title: m.model,
                    start: nextDate,
                    color: c,
                    allDay: true
                }

            }).filter(e=>e)
        }
    }
}

)