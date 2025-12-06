import { useNavigate } from "react-router-dom"
import { useAppDispatch } from "../hooks"
import { useForm } from "react-hook-form"

type LoginFormValues = {
    username: string;
}

const LoginPage = () => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const {register, handleSubmit, formState} = useForm<LoginFormValues>({
        defaultValues: {username: ''}
    })
  return (
    <div className="card card-auth">
      <h1 className="card-title">Вход</h1>
      <p className="card-subtitle">Введи ник, чтобы продолжить</p>

      <form action="" className="form">
        <label htmlFor="" className="form-field">
            <span>Никнейм</span>
            <input type="text" placeholder="money_master" {...register('username', {
                required: 'Введите никнейм'
            })}
            />
        </label>
      </form>
    </div>
  )
}

export default LoginPage
