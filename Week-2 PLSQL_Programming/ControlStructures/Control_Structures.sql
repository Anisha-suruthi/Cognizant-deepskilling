create table Customers(
    CustomerID number primary key,
    Name varchar(50),
    Age number,
    Balance number,
    IsVIP varchar(5)
);

create table Loans(
    LoanID number primary key,
    CustomerID number,
    InterestRate number,
    DueDate Date,
    Foreign key(CustomerID) references Customers(CustomerID)
);

insert into Customers values(1,'Alice',65,12000,'FALSE');
insert into Customers values(2,'Bob',45,8000,'FALSE');
insert into Customers values(3,'Charlie',70,15000,'FALSE');
insert into Customers values (4,'David',30,5000,'FALSE');

commit;

insert into Loans values(101,1,8.5,SYSDATE+10);
insert into Loans values(102,2,9.0,SYSDATE+40);
insert into Loans values(103,3,7.5,SYSDATE+20);
insert into Loans values(104,4,10.0,SYSDATE+60);

commit;


SET SERVEROUTPUT ON;

BEGIN
    FOR c IN (SELECT CustomerID,Age FROM Customers)
    LOOP
        IF c.Age>60 THEN
           UPDATE LOANS
           SET InterestRate=InterestRate-1
           WHERE CustomerID=c.CustomerID;
           DBMS_OUTPUT.PUT_LINE('Discount applied to Customer ID: '||c.CustomerID);
        END IF;
    END LOOP;
    COMMIT;
END;
/

SET SERVEROUTPUT ON;

BEGIN
    FOR c in (SELECT CustomerID,Balance FROM Customers)
    LOOP
        IF c.Balance>10000 THEN
           UPDATE Customers
           SET IsVIP='TRUE'
           WHERE CustomerID=c.CustomerID;
           DBMS_OUTPUT.PUT_LINE('Customer '||c.CustomerID||' promoted to VIP');
        END IF;
    END LOOP;
    COMMIT;
END;
/
SET SERVEROUTPUT ON;

BEGIN

    FOR l IN
    (
        SELECT c.Name,
               l.DueDate
        FROM Customers c
        JOIN Loans l
        ON c.CustomerID=l.CustomerID
        WHERE l.DueDate BETWEEN SYSDATE
                            AND SYSDATE+30
    )
    LOOP
        DBMS_OUTPUT.PUT_LINE('Reminder: Loan for '||l.Name||' is due on '||TO_CHAR(l.DueDate,'DD-MON-YYYY'));

    END LOOP;

END;
/

