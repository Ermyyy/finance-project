import { useNavigate } from "react-router-dom"
import { useAppDispatch } from "../hooks"
import { useForm } from "react-hook-form"
import { login } from "../store-slices/authSlice";

type LoginFormValues = {
    username: string;
}

const LoginPage = () => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const {register, handleSubmit, formState} = useForm<LoginFormValues>({
        defaultValues: {username: ''}
    })

    const onSubmit = (data:LoginFormValues) => {
      dispatch(login(data.username.trim() || 'guest'));
      navigate('/')
    }
  return (
    <div className="card card-auth">
      <h1 className="card-title">Вход</h1>
      <p className="card-subtitle">Введи ник, чтобы продолжить</p>

      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <label className="form-field">
            <span>Никнейм</span>
            <input type="text" placeholder="money_master" {...register('username', {
                required: 'Введите никнейм'
            })}
            />
            {formState.errors.username && (
              <span className="form-error">{formState.errors.username.message}</span>
            )} 
        </label>
        <button type="submit" className="btn btn-primary full-width">Войти</button>
      </form>
    </div>
  )
}

export default LoginPage
