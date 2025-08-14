import {render, screen, fireEvent} from '@testing-library/react';
import FormLogin  from '../components/FormLogin';

describe('FormLogin', () => {

  test('botón deshabilitado cuando todo está vacío', () => {
    render(<FormLogin />);
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i });
    expect(loginButton).toBeDisabled();
  });

  test('botón habilitado cuando los campos están llenos', () => {
    render(<FormLogin />);
    const usuarioInput = screen.getByLabelText(/usuario/i);
    const contraseñaInput = screen.getByLabelText(/contraseña/i);
    const codigoInput = screen.getByLabelText(/código de cliente/i);
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i });

    fireEvent.change(usuarioInput, { target: { value: 'testuser' } });
    fireEvent.change(contraseñaInput, { target: { value: 'password123' } });
    fireEvent.change(codigoInput, { target: { value: 'codigo123' } });

    expect(loginButton).toBeEnabled();
  });

  test('al hacer clic en el botón habilitado se llama a Login con los valores correctos', () => {
    const spyLogin = jest.spyOn(console, 'log').mockImplementation(() => {});
    render(<FormLogin />);
    const usuarioInput = screen.getByLabelText(/usuario/i);
    const contraseñaInput = screen.getByLabelText(/contraseña/i);
    const codigoInput = screen.getByLabelText(/código de cliente/i);
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i });

    fireEvent.change(usuarioInput, { target: { value: 'testuser' } });
    fireEvent.change(contraseñaInput, { target: { value: 'password123' } });
    fireEvent.change(codigoInput, { target: { value: 'codigo123' } });

    fireEvent.click(loginButton);

    expect(spyLogin).toHaveBeenCalledWith("Login", {
      codigo: 'codigo123',
      usuario: 'testuser',
      contraseña: 'password123'
    });
    spyLogin.mockRestore();
  });

});
