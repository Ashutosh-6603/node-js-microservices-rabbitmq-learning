const amqp = require("amqplib");

async function start() {
  try {
    connection = await amqp.connect("amqp://rabbitmq");
    channel = await connection.createChannel();

    await channel.assertQueue("task_created");

    console.log("Notification Service is listening to Messages");

    channel.consume("task_created", (msg) => {
      const taskData = JSON.parse(msg.content.toString());

      console.log("New Task: ", taskData);
      console.log("Notification : New Task Title: ", taskData.title);

      channel.ack(msg);
    });
  } catch (error) {
    console.error("RabbitMQ Connection Error: ", error.message);
  }
}

start();
