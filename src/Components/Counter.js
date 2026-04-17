import React,{ useEffect, useState} from 'react'
import countimg from '../assest/t-shirt.7a6c302e.png'
const Counter = () => {

    const targetDate = new Date("2026-12-31T23:59:59").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days: days < 10 ? "0" + days : days,
        hours: hours < 10 ? "0" + hours : hours,
        minutes: minutes < 10 ? "0" + minutes : minutes,
        seconds: seconds < 10 ? "0" + seconds : seconds,
      });

    }, 1000);

    return () => clearInterval(interval);
  }, []);


  return (
    <div className='counter-section section-padding'>
        <div className='container'>
            <div className='media-box-count'>
                <img src={countimg} alt='countimage' className='counterimage' />
                <div className='content'>
                    <div className='counter-box'>
                        <div className='box'>
                            <span className='digit'>{timeLeft.days}</span>
                            <span className='days'>days</span>
                        </div>
                        <div className='box'>
                            <span className='digit'>{timeLeft.hours}</span>
                            <span className='days'>Hours</span>
                        </div>
                        <div className='box'>
                            <span className='digit'>{timeLeft.minutes}</span>
                            <span className='days'>Minutes</span>
                        </div>
                        <div className='box'>
                            <span className='digit'>{timeLeft.seconds}</span>
                            <span className='days'>Seconds</span>
                        </div>
                    </div>
                    <div className='content-text'>
                        <h1>20% OFF FOR ALL T-SHIRT COLLECTION</h1>
                        <div className='des'>
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro quisquam, odit assumenda sit modi commodi esse necessitatibus temporibus aperiam veritatis eveniet!
                        </div>
                        <button className='button btn'>
                            View More
                        </button>
                    </div>
                </div>
            </div>
            
        </div>
    </div>
  )
}

export default Counter