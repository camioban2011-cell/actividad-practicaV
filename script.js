import { createClient } from
'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'const SUPABASE_URL = 'https://ybfwsvvkrzfdshozcosh.supabase.co'';
const SUPABASE_key='sb_publishable_gWpIkNY94xUV3D8LaQFAfQ_3z-2Dtuz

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
