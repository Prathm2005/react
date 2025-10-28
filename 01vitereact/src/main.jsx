import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import PM from './pm.jsx'

// function Myapp(){
//   return(
//     <div>
//       <h1>This is the custom react</h1>
//     </div>

//   );
// }

// const reactelement={
//   type:'a',
//   props:{
//       href:'https://google.com',
//       target:'_blank',


//   },
//   children:'Visit the google'
// }

// const anotherelement=(
//   <a href="https://google.com" target='_blank'>Visit the google</a>
// )


const reactelement= React.createElement(
  'a',
  {href:'https://google.com',target:'_blank'},'visit the google'
)
const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <PM/>
)
