package com.example;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class LoggingExample {

    private static final Logger logger =
            LoggerFactory.getLogger(LoggingExample.class);

    public static void main(String[] args) {

        logger.info("Application Started");

        logger.warn("This is a warning message.");

        try {
            int result = 10 / 0;
            logger.info("Result = {}", result);
        } catch (ArithmeticException e) {
            logger.error("Error: Division by zero.", e);
        }

        logger.info("Application Finished");
    }
}