import {render, screen, fireEvent} from "@testing-library/react"
import Highlights from "../Components/highlights"

test("checking rending", () => {
    render(<Highlights />)
    const first = screen.getByText(/What's Special inside/i)
    expect(first).toBeInTheDocument();
})