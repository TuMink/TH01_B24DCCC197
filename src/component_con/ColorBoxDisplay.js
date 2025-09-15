const ColorBoxDisplay = ({color}) => {
    const style = {
        height: "100px",
        width: "100px",
        backgroundColor: color,
    }
    
    return (
        <div style = {style}></div>
    )
}
export default ColorBoxDisplay;