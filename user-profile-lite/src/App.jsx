import './App.css'
import UserProfile from './UserProfile';

function App() {
  return (
    <div>
      <h1>My HomePage</h1>
      <div>
        <UserProfile
          name="Sad So"
          bio="This person is a freelance developer specializing in web applications in modern Javascript"
          profileImage="/stock-man.jpg"
        />
      </div>
      <div>
        <UserProfile
          name="Sally Mo"
          bio="This person does product things after being inspired by the best app for its time, Basecamp"
          profileImage="/stock-woman.jpg"
        />
      </div>
    </div>
  )
}

export default App
