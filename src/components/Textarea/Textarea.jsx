function Textarea({name,placeholder,value,onChange}){
    return (
        <textarea
            name={name}
            placeholder={placeholder}
            minLength={300}
            maxLength={2000}
            value={value}
            onChange={onChange}
            required>

        </textarea>
    )
}

export default Textarea;