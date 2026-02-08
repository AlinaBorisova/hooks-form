import './App.css'
import { CommentsSection } from './components/CommentsSection/CommentsSection';
import { Signin, type SigninForm } from './components/Signin/Signin'
import { Signup, type SignupForm } from './components/Signup/Signup';

function App() {
  const handleSignin = (inputs: SigninForm) => {
    console.log("Данные получены в App и готовы к отправке на сервер:", inputs);
    alert(`Добро пожаловать, ${inputs.email}!`);
  };

  const handleSignup = (inputs: SignupForm) => {
    console.log("Данные получены в App и готовы к отправке на сервер:", inputs);
    alert(`Добро пожаловать, ${inputs.email}!`);
  };

  return (
    <div className="app">
      {/* <Signin onSubmit={handleSignin} />
      <Signup onSubmit={handleSignup} /> */}
      <CommentsSection />
    </div>
  )
}

export default App
