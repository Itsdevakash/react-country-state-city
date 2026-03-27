import { Button, Form, Select } from 'antd'
import { useEffect, useState } from 'react'
import { GetCountries, GetState, GetCity } from 'react-country-state-city'

const App = () => {  
  const [countries, setCountries] = useState([])
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])

  const getData = (values)=>{
    console.log(values)
  }

  const loadCountries = async ()=>{
    const countriesData = await GetCountries()
    const options = countriesData.map((country)=>({
      label: country.name,
      value: country.name,
      id: country.id
    }))
    setCountries(options)
  }

  const onCountrySelect = async (country, option)=>{
    const statesData = await GetState(option.id)
    const options = statesData.map((state)=>({
      label: state.name,
      value: state.name,
      id: state.id,
      countryId: option.id
    }))
    setStates(options)
  }

  const onStateSelect = async (state, option)=>{
    const citiesData = await GetCity(option.countryId, option.id)
    const options = citiesData.map((city)=>({
      label: city.name,
      value: city.name
    }))
    setCities(options)
  }
  

  useEffect(()=>{
    loadCountries()
  }, [])

  return (
    <div className='bg-gray-200 min-h-screen flex items-center justify-center'>
      <div className='bg-white rounded-lg p-8 shadow-lg w-lg'>
        <h1 className='text-3xl font-bold mb-5'>Country state city</h1>
        <Form onFinish={getData}>
          <Form.Item
            name="country"
            rules={[{required: true}]}
          >
            <Select 
              size='large'
              placeholder="Choose country"
              options={countries}
              showSearch
              onChange={onCountrySelect}
            />
          </Form.Item>

          <Form.Item
            name="state"
            rules={[{required: true}]}
          >
            <Select 
              size='large'
              placeholder="Choose state"
              showSearch
              options={states}
              onChange={onStateSelect}
            />
          </Form.Item>

          <Form.Item
            name="city"
            rules={[{required: true}]}
          >
            <Select 
              size='large'
              placeholder="Choose city"
              showSearch
              options={cities}
            />
          </Form.Item>

          <Form.Item>
            <Button htmlType='submit' type='primary' danger size='large'>Submit</Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  )
}

export default App