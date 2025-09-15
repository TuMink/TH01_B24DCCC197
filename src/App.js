import ColorPicker from "./component_con/ColorPicker";
import ToDoApp from "./component_con/ToDoApp";
import ShoppingFunc from "./component_con/ShoppingFunc";
import PostDisplay from "./component_con/PostDisplay";
import QuizzApp from "./component_con/QuizzApp";
function App() {
  return (
    <div>
      <h1>Bài thực hành 01 - B24DCCC197 - Đoàn Tuấn Minh</h1>

      <h2>Bài 1: To-do list</h2>
      <ToDoApp/>

      <h2>Bài 2: Color Picker</h2>
      <ColorPicker/>
      
      <h2>Bài 3: Giỏ Hàng</h2>
      <ShoppingFunc/>

      <h2>Bài 4: Like/Dislike Post</h2>
      <PostDisplay text="Học ReactJS có khó không?" />
      <PostDisplay text="Tuấn Minh có đập trai không?:>" />
      <PostDisplay text="Lập trình web có vui không?" />

      <h2>Bài 5: Quizz App</h2>
      <QuizzApp/>

    </div>
    
  );
}

export default App;