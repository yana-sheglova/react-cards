import './App.css'
import Card from './components/Card'
import CardCompact from './components/CardCompact'

function App() {
  return (
    <div className='app'>
      <Card 
        imageSrc=',/path'
        imageAlt='Image cap'
        title='Card title'
        text='Some quick example text to build on the card title...'
      />

      <CardCompact 
        title='Compact Card'
        text='This is a compact version'
      />

      <Card 
        title='Custom Content Card'
        buttonText='Submit'
        buttonOnClick={() => console.log('Submitted')}
      >
        <form>
          <input type='text' placeholder='Enter your name'/>
          <input type='email' placeholder='Enter your email'/>
        </form>
      </Card>
    </div>
  )
}

export default App