import { useNavigate } from 'react-router'

export default function SubmitGoBack({resetInput}) {

    const navigate = useNavigate();
    //gonext and/or go back to previous page
    return (
        <div className="NavigationButtons">
            <button className="submitButton" type="submit">Continue</button>
            <button className="backButton" type="button" onClick={() => {
                resetInput && resetInput();
                navigate(-1)}
                }>
                Back
            </button>
        </div>
    );
}