export default function Button({onFive}: {onFive : ()=>void}){
    return(
        <button onClick = {onFive}>버튼 컴포넌트 클릭</button>
    )
}