export default function ButtonDots({color="#747372", direction='right'}){
    var dirClass = '';
    switch(direction){
        case 'bottom': dirClass = 'rotate-[90deg]'; break;
        case 'top': dirClass = 'rotate-[-90deg]'; break;
        case 'left': dirClass = 'rotate-[180deg]'; break;
    }
    return  <div className="relative flex w-[11px] h-[17px]">
                <svg className={`w-full h-full origin-center ${dirClass}`} viewBox="0 0 11 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="8.5" cy="8.5" r="2.5" transform="rotate(-90 8.5 8.5)" fill={color}/>
                    <circle cx="2.5" cy="2.5" r="2.5" transform="rotate(-90 2.5 2.5)" fill={color}/>
                    <circle cx="2.5" cy="14.5" r="2.5" transform="rotate(-90 2.5 14.5)" fill={color}/>
                </svg>
            </div>; 
}