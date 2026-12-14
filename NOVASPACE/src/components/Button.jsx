function Button(props){
    return(
        <div className="Button bg-[#2c2c2c] rounded-xl border-none">
            <button
            {...props}
            >Get early access</button>
        </div>
    )
}
export default Button