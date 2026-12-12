import { createClient } from
'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'PEGA_AQUI_TU_SUPABASE_URL';
const SUPABASE_KEY = 'PEGA_AQUI_TU_PUBLISHABLE_KEY';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const formulario = document.getElementById('formulario');
const mensaje = document.getElementById('mensaje');

formulario.addEventListener('submit', async function(event) {
    event.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;

    mensaje.textContent = 'Verificando...';

    const { data, error } = await supabase.auth.signInWithPassword({
        email: usuario,
        password: contrasena
    });

    if (error) {
        mensaje.textContent = 'Usuario o contraseña inválidos.';
    } else {
        window.location.href = 'bienvenida.html';
    }
});
