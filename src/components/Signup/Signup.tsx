import { TextInput } from '../TextInput/TextInput';
import styles from './Signup.module.css';
import { FormButton } from '../FormButton/FormButton';
import { useActionState, useEffect } from 'react';
import { RadioInput } from '../RadioInput/RadioInput';

export interface SignupForm {
  [key: string]: string;
};

interface FormState {
  email?: string;
  password?: string;
  password_confirm?: string;
  errors?: {
    email?: string;
    password?: string;
    gender?: string;
    password_confirm?: string;
    nick?: string;
  };
  success?: boolean;
  gender?: string;
  nick?: string;
  formKey?: string;
  payload?: SignupForm;
};

const initialState: FormState = {
  email: '',
  password: '',
  gender: '',
  nick: '',
  success: false,
  password_confirm: '',
  formKey: 'initial'
};

const sendData = async (_: FormState, formData: FormData): Promise<FormState> => {
  const rawData = Object.fromEntries(formData.entries());

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const confirm = formData.get('password_confirm') as string;
  const gender = formData.get('gender') as string
  const nick = formData.get('nick') as string || '';
  const errors: FormState['errors'] = {};

  if (!email) errors.email = 'Поле Email не может быть пустым';

  if (!password) errors.password = 'Поле Пароль не может быть пустым';

  if (password !== confirm) errors.password_confirm = 'Пароли не совпадают';

  if (!gender) errors.gender = 'Выберите пол';

  if (Object.keys(errors).length > 0) {
    return { errors, ...rawData, formKey: `error-${Date.now()}` };
  }

  await new Promise((resolve) => setTimeout(resolve, 2000))

  return {
    success: true,
    formKey: `success-${Date.now()}`,
    payload: {
      email,
      password,
      nick,
      gender,
    }
  };
};

export const Signup = ({ onSubmit }: { onSubmit: (state: SignupForm) => void }) => {
  const [state, formAction, isPending] = useActionState(sendData, initialState);

  useEffect(() => {
    if (state?.success && state?.payload) {
      onSubmit(state.payload as SignupForm);
    }
  }, [state, onSubmit]);

  return (
    <div className={styles.signup}>
      <h1 className={styles.title}>Форма регистрации</h1>
      <form key={state?.formKey} className={styles.form} action={formAction}>
        <TextInput
          label="Email"
          defaultValue={state?.email}
          placeholder="Email"
          name="email"
          type="email"
          withAsterisk={true}
          error={isPending ? undefined : state?.errors?.email}
        />

        <TextInput
          label="Ник"
          defaultValue={state?.nick}
          placeholder="Ник"
          name="nick"
          type="text"
          icon="@"
        />

        <div className={styles.radioWrapper}>
          <RadioInput label="Мужской" name="gender" value="male" defaultChecked={state?.gender === 'male'} />
          <RadioInput label="Женский" name="gender" value="female" defaultChecked={state?.gender === 'female'} />
        </div>
        {!isPending && state?.errors?.gender && (
          <span className={styles.errorText}>{state.errors.gender}</span>
        )}

        <TextInput
          label="Пароль"
          defaultValue={state?.password}
          placeholder="Пароль"
          name="password"
          type="password"
          withAsterisk={true}
          error={isPending ? undefined : state?.errors?.password}
        />
        <TextInput
          label="Повторите пароль"
          defaultValue={state?.password_confirm}
          placeholder="Повторите пароль"
          name="password_confirm"
          type="password"
          withAsterisk={true}
          error={isPending ? undefined : state?.errors?.password_confirm}
        />

        <FormButton btnName="Зарегистрироваться" />
      </form>
    </div>
  );
};