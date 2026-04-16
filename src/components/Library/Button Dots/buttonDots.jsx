export default function ButtonDots({color="#747372", direction='right'}){
    return  <div className="button-dots">
                <svg width="11" height="17" viewBox="0 0 11 17" fill="none" className={direction} xmlns="http://www.w3.org/2000/svg">
                    <circle cx="8.5" cy="8.5" r="2.5" transform="rotate(-90 8.5 8.5)" fill={color}/>
                    <circle cx="2.5" cy="2.5" r="2.5" transform="rotate(-90 2.5 2.5)" fill={color}/>
                    <circle cx="2.5" cy="14.5" r="2.5" transform="rotate(-90 2.5 14.5)" fill={color}/>
                </svg>
            </div>; 
}