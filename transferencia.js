const pool = require('./db');

async function realizarTransferencia(cuentaOrigenId, cuentaDestinoId, monto) {

  const client = await pool.connect();

  try {

    await client.query('BEGIN');

    await client.query(
      'UPDATE cuentas SET saldo = saldo - $1 WHERE id = $2',
      [monto, cuentaOrigenId]
    );

    await client.query(
      'UPDATE cuentas SET saldo = saldo + $1 WHERE id = $2',
      [monto, cuentaDestinoId]
    );

    await client.query('COMMIT');

    console.log("Transferencia realizada correctamente");

  } catch (error) {

    await client.query('ROLLBACK');

    console.log("Error en la transferencia. Se revirtió la transacción");

  } finally {

    client.release();

  }

}

realizarTransferencia(2, 1, 600);