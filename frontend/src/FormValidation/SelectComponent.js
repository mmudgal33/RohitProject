import React from 'react';
import Select from 'react-select';

import { District } from './District'
import { State } from './State'
import { Tehsil } from './Tehsil'
import { useState } from 'react';

let district = '';
let state = '';
let tehsil = '';


export function SelectComponent() {
    /* props.name="farhan";  cannot be done, prop can't change*/
    return (
        <>
    
            <div style={{display: 'flex', justifyContent: 'space-around', flexDirection: 'row' }}>
                <SelectComponentState />
                <SelectComponentDistrict />
                <SelectComponentTehsil />

            </div>


        </>
    );
}






export function SelectComponentState() {

    const [selectedOption1, setselectedOption1] = useState(null);
    const handleChange = (selectedOption1) => {
        setselectedOption1(selectedOption1);
        console.log(selectedOption1);
        state = selectedOption1.value;

    };


    var result = State.map(item => ({ 'value': item, 'label': item }));
    // console.log(result);

    return (
        <div style={{ maxWidth: "500px" }}>
            <Select
                options={result}
                value={selectedOption1}
                onChange={handleChange}
                // isSearchable={false}
                placeholder='State'
                classNames={{
                    control: (state) =>
                        state.isFocused ? 'border-red-600' : 'border-grey-300',
                }}

                name='state'

            />


        </div>
    );
}



export function SelectComponentDistrict() {

    const [selectedOption2, setselectedOption2] = useState(null);
    const handleChange = (selectedOption2) => {
        setselectedOption2(selectedOption2);
        console.log(selectedOption2);
        district = selectedOption2.value;

    };


    var result = District.map(item => ({ 'value': item, 'label': item }));
    // console.log(result);

    return (
        <div style={{ maxWidth: "500px" }}>
            <Select
                options={result}
                value={selectedOption2}
                onChange={handleChange}
                // isSearchable={false}
                placeholder='District'
                classNames={{
                    control: (state) =>
                        state.isFocused ? 'border-red-600' : 'border-grey-300',
                }}

                name='district'

            />


        </div>
    );
}



export function SelectComponentTehsil() {

    const [selectedOption3, setselectedOption3] = useState(null);
    const handleChange = (selectedOption3) => {
        setselectedOption3(selectedOption3);
        console.log(selectedOption3);
        tehsil = selectedOption3.value;

    };


    var result = Tehsil.map(item => ({ 'value': item, 'label': item }));
    // console.log(result);

    return (
        <div >
            <Select
                options={result}
                value={selectedOption3}
                onChange={handleChange}
                // isSearchable={false}
                placeholder='Tehsil'
                classNames={{
                    control: (state) =>
                        state.isFocused ? 'border-red-600' : 'border-grey-300',
                }}

                name='tehsil'

            />


        </div>
    );
}


export { state, district, tehsil }