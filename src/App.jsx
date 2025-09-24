import { Suspense } from 'react';
import './App.css'
import Countries from './Countries/Countries'
import Loader from './Countries/Loader';

const countries = async () => {
  const url = 'https://openapi.programming-hero.com/api/all';
  const res = await fetch(url);
  return res.json();
}

function App() {
  const countriesPromise = countries();

  return (
    <>
      <Suspense fallback={<Loader></Loader>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
