
import './App.css'

function App() {

  const myName = "Kostya"

  const imageSrc =
  "https://letsenhance.io/static/73136da51c245e80edc6ccfe44888a99/396e9/MainBefore.jpg"
  const imageAlt = "Хамелеон"

  const myFavoriteSite = {
    назва_сайту: "YouTube",
    url: "https://www.youtube.com/?app=desktop&gl=UA&hl=uk"
  }

  const numberOne = 6
  const numberTwo = 9
  const sum = numberOne + numberTwo

const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <>
      <div>
        <h1>{myName}</h1>
        <p>Ласкаво просимо до нашого сайту!</p>
        <img src="{imageSrc}" alt="{imageAlt}" />
        <a href="{myFavoriteSite.url}">{myFavoriteSite.назва_сайту}</a>
        <p>
          сума {numberOne} {numberTwo} дорівнює {sum}
        </p>
        <ul>
          {colors.map((color, index) => (
            <li key={index}>{color}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App
