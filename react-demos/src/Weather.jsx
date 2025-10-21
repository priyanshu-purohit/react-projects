import React from 'react'


const Weather = ({temp}) => {

        if(temp < 15)
        {
            return (<p>It's cold outside! </p>)
        }
        else if(temp >=15 && temp <= 25)
        {
            return (<p> It's nice outside! </p>)
        }
        else
        {
            return (<p> It's hot outside! </p>)
        }


}

export default Weather
