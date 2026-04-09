export default function Wave({color}){
    return (
        <svg width="516" height="91" viewBox="0 0 2480 455" version="1.1" xmlns="http://www.w3.org/2000/svg" style={{ fillRule: 'evenodd', clipRule: 'evenodd', strokeLinejoin: 'round', strokeMiterlimit: 2 }}>
            <path id="top" d="M1248.333,10.417c682.083,3.333 507.5,437.5 1232.083,437.5l-2480.417,0c727.5,0 548.333,-437.5 1240,-437.5l8.333,0Z" style={{ fill: color, fillRule: 'nonzero' }}/>
            <path id="bottom" d="M349.583,6.25c518.75,0 412.5,445.417 890.833,445.417c478.333,0 371.25,-445.417 890.833,-445.417l-1781.667,0Z" style={{ fill: color, fillRule: 'nonzero' }}/>
        </svg>
    );
}