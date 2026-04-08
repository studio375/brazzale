export default function Wave({color}){
    return (
        <svg width="516" height="200" viewBox="0 0 516 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="path-1-outside-1_265_290" maskUnits="userSpaceOnUse" x="72.3066" y="102.653" width="371" height="97" fill="black">
                <rect fill="white" x="72.3066" y="102.653" width="371" height="97"/>
                <path d="M256.795 197.65C154.863 196.931 180.958 105 72.6934 105L443.307 105C334.617 105 361.344 197.653 258 197.653L256.795 197.65Z"/>
            </mask>
            <path id="bottom" d="M256.795 197.65C154.863 196.931 180.958 105 72.6934 105L443.307 105C334.617 105 361.344 197.653 258 197.653L256.795 197.65Z" fill={color}/>
            <path id="top" d="M259.679 0.00390625C401.597 0.709483 365.265 91 516 91H0C151.327 91 114.116 0 258 0L259.679 0.00390625Z" fill={color}/>
        </svg>
    );
}