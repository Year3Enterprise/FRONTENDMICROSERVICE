import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import FormContainer from '../components/FormContainer';
import axios from 'axios';
import { COUNTRIES_URL, BASE_URL, STATES_URL } from '../constants';
import { toast } from 'react-toastify';
import { useRegisterMutation } from '../slices/usersApiSlice';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

function RegisterScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [addressLine1, setAddressLine1] = useState('');
    const [addressLine2, setAddressLine2] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [country, setCountry] = useState({ id: 1 });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [register, { isLoading }] = useRegisterMutation();
    const { userInfo } = useSelector(state => state.auth);
    const { search } = useLocation();
    const sp = new URLSearchParams(search);
    const redirect = sp.get('redirect') || '/login';

    useEffect(() => {
        if (userInfo) {
            navigate(redirect);
        }
    }, [userInfo, redirect, navigate]);

    // Fetch countries when component mounts 
    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const { data } = await axios.get(BASE_URL + COUNTRIES_URL);
                if (Array.isArray(data)) {
                    setCountries(data);
                }
            } catch (error) {
                console.error('Error fetching countries:', error);
            }
        };
        fetchCountries();
    }, []);

    // Fetch states when country changes
    useEffect(() => {
        const fetchStates = async () => {
            if (country && country.id) {
                try {
                    // FIXED: String interpolation altered to accurately produce /usermicroservice/api/states/country/{id}
                    const { data } = await axios.get(`${BASE_URL}${STATES_URL}/country/${country.id}`);
                    if (Array.isArray(data)) {
                        setStates(data);
                    } else {
                        console.error('Data received from states endpoint is not an array:', data);
                    }
                } catch (error) {
                    console.error('Error fetching states:', error);
                }
            }
        };
        fetchStates();
    }, [country]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const res = await register({
                email,
                password,
                firstName,
                lastName,
                phoneNumber,
                addressLine1,
                addressLine2,
                city,
                state,
                country,
                postalCode
            }).unwrap();
            
            toast.success('Registration successful! Redirecting to login...');
            navigate('/login');
        } catch (err) {
            toast.error(err?.data?.message || err.error || 'Registration failed');
        }
    };

    return (
        <FormContainer>
            <h1>Sign Up</h1>
            <Form onSubmit={submitHandler}>
                <Form.Group controlId='firstName' className='mb-2'>
                    <Form.Label>First Name</Form.Label>
                    <Form.Control type='text' placeholder='Enter first name'
                        value={firstName} onChange={(e) => setFirstName(e.target.value)} required></Form.Control>
                </Form.Group>
                
                <Form.Group controlId='lastName' className='mb-2'>
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control type='text' placeholder='Enter last name' value={lastName}
                        onChange={(e) => setLastName(e.target.value)} required></Form.Control>
                </Form.Group>
                
                <Form.Group controlId='email' className='mb-2'>
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control type='email' placeholder='Enter email' value={email}
                        onChange={(e) => setEmail(e.target.value)} required></Form.Control>
                </Form.Group>
                
                <Form.Group controlId='password' className='mb-2'>
                    <Form.Label>Password</Form.Label>
                    <Form.Control type='password' placeholder='Enter password'
                        value={password} onChange={(e) => setPassword(e.target.value)} required></Form.Control>
                </Form.Group>
                
                <Form.Group controlId='phoneNumber' className='mb-2'>
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control type='text' placeholder='Enter phone number'
                        value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)}></Form.Control>
                </Form.Group>
                
                <Form.Group controlId='addressLine1' className='mb-2'>
                    <Form.Label>Address Line 1</Form.Label>
                    <Form.Control type='text' placeholder='Enter address line 1'
                        value={addressLine1} onChange={(e) => setAddressLine1(e.target.value)}></Form.Control>
                </Form.Group>
                
                <Form.Group controlId='addressLine2' className='mb-2'>
                    <Form.Label>Address Line 2</Form.Label>
                    <Form.Control type='text' placeholder='Enter address line 2'
                        value={addressLine2} onChange={(e) => setAddressLine2(e.target.value)}></Form.Control>
                </Form.Group>
                
                <Form.Group controlId='city' className='mb-2'>
                    <Form.Label>City</Form.Label>
                    <Form.Control type='text' placeholder='Enter city' value={city}
                        onChange={(e) => setCity(e.target.value)}></Form.Control>
                </Form.Group>
                
                <Form.Group controlId='country' className='mb-2'>
                    <Form.Label>Country</Form.Label>
                    <Form.Control
                        as='select'
                        value={country ? country.id : ''}
                        onChange={(e) => {
                            // FIXED: Converted e.target.value to Number to strictly match object schema IDs
                            const selectedId = Number(e.target.value);
                            const selectedCountry = countries.find(c => c.id === selectedId);
                            setCountry(selectedCountry || { id: selectedId });
                        }}
                    >
                        <option value=''>Select Country</option>
                        {Array.isArray(countries) && countries.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </Form.Control>
                </Form.Group>
                
                <Form.Group controlId='state' className='mb-3'>
                    <Form.Label>State</Form.Label>
                    <Form.Control as='select' value={state} onChange={(e) => setState(e.target.value)}>
                        <option value=''>Select State</option>
                        {Array.isArray(states) && states.map((s) => (
                            <option key={s.id} value={s.name}>
                                {s.name}
                            </option>
                        ))}
                    </Form.Control>
                </Form.Group>
                
                <Form.Group controlId='postalCode' className='mb-3'>
                    <Form.Label>Postal Code</Form.Label>
                    <Form.Control type='text' placeholder='Enter postal code'
                        value={postalCode} onChange={(e) => setPostalCode(e.target.value)}></Form.Control>
                </Form.Group>
                
                <Button type='submit' variant='primary' className='mt-2' disabled={isLoading}>
                    {isLoading ? 'Registering...' : 'Sign Up'}
                </Button>
            </Form>
            
            <Row className='py-3'>
                <Col>
                    Have an Account? <Link to={'/login'}>Login</Link>
                </Col>
            </Row>
        </FormContainer>
    );
}

export default RegisterScreen;