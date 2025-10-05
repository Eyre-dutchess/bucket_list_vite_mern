import {fireEvent, render, screen} from "@testing-library/react";
import AddNew from "../AddNew.tsx";

const mockedSetTitle = jest.fn()
const mockedHandleSubmit = jest.fb();

describe("AddNew", ()=>{
    it('should render input element', async()=>{
        render(
            <AddNew  
                title={""}
                setTitle = {mockedSetTitle}
                handleSubmit={mockedHandleSubmit}
            />);
        const inputElement =  screen.getByPlaceholderText(/add new dreams here/i);
        expect(inputElement).toBeInTheDocument();
    });

    it('should be able to type in input', async ()=>{
        render(
            <AddNew 
                title={""}
                setTitle = {mockedSetTitle}
                handleSubmit={mockedHandleSubmit}
            />
        );
        const inputElement = screen.getByPlaceholderText(/add new dreams here/i)
        fireEvent.change(inputElement, {target: {value: "testing"}});
        expect(inputElement.value).toBe("testing")
    });

    it('should have empty input when add button is click', async ()=>{
        render(
            <AddNew 
                title={""}
                setTitle = {mockedSetTitle}
                handleSubmit={mockedHandleSubmit}
            />
        );
        const inputElement = screen.getByPlaceholderText(/add new dreams here/i);
        const buttonElement = screen.getByRole("button", {name: /Add/i});
        fireEvent.change(inputElement, {target: {value: "testing"}});
        fireEvent.click(buttonElement)
        expect(inputElement.value).toBe("")
    })
})