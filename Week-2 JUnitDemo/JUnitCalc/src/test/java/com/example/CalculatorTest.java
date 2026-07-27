package com.example;

import org.junit.After;
import org.junit.Before;
import org.junit.Test;
import static org.junit.Assert.assertEquals;
public class CalculatorTest {
    private Calculator calculator;
    @Before
    public void setUp() {
        System.out.println("Setting up...");
        calculator = new Calculator();
    }
    @After
    public void tearDown() {
        System.out.println("Cleaning up...");
        calculator = null;
    }
    @Test
    public void testAdd() {
        int a = 10;
        int b = 20;
        int result = calculator.add(a, b);
        assertEquals(30, result);
    }
}