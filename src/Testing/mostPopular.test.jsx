
import {render, screen} from "@testing-library/react"
import PopularDishes from "../Components/mostPopular"

test("what is rendering", ()=> {
    render(<PopularDishes />)
    const el = screen.getByText(/popular dishes/i)    
    expect(el).toBeInTheDocument();
})