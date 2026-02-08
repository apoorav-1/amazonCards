import "./Price.css"
export default function Price({oldPrice , newPrice }){
    return(
        <div class="Price">
            <span class="old">{oldPrice}</span>
            &nbsp;&nbsp;&nbsp;
            <span class="new">{newPrice}</span>
        </div>
    )
}