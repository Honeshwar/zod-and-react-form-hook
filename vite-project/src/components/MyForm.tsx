import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod"
// zod combine with react hook form
// - typescript validating library + react hook form library(help to write less code(no need to manually define state, handle change logic and onsubmit,...))
// -why use zod: because react hook form give us basic validating that we can achieve using html attribute, but zod give us more complex validating


// zod schema define kiya
const formSchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters long'),
    email: z.email('Invalid email address'),
})

// create type
type FormSchema = z.infer<typeof formSchema>

console.log(formSchema.safeParse({ name: 'John Doe', email: 333 }));
function MyForm() {
    //register is use to register the field in react hook form, 
    // handleSubmit is use to handle the submit event
    // getValues is use to get the values of the form
    // watch is use to watch the value of the form
    // formState is use to get the state of the form
  const { register, handleSubmit, getValues, watch , formState:{errors}} = useForm<FormSchema>({
    defaultValues: {
      name: '',
      email: '',
    },
    resolver: zodResolver(formSchema),
  });

  console.log(watch('name'));// re-render this component on input changes of name field
//   console.log(watch('email'));
console.log("rerender");
  const onSubmit = () => {
    console.log('data', getValues?.());
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        Name:
        <input
          type="text"
          {...register("name",{required: 'Name is required'})}
        />
      </label>
      {errors?.name && <p>{errors?.name?.message ?? 'error'}</p>}
      <br />
      <label>
        Email:
        <input
          type="email"
          {...register('email', {required: 'Name is required'})}
        />
      </label>
      {errors?.email && <p>{errors?.email?.message ?? 'error'}</p>}
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}

export default MyForm;