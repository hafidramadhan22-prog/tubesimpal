CREATE DATABASE IF NOT EXISTS pisang;
USE pisang;

CREATE TABLE IF NOT EXISTS User (
    UserID VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS BillSession (
    sessionID VARCHAR(255) PRIMARY KEY,
    dateCreates DATE
);

CREATE TABLE IF NOT EXISTS Item (
    ItemID VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255),
    price DOUBLE
);

CREATE TABLE IF NOT EXISTS Participant (
    participantID VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS Summary (
    sessionID VARCHAR(255),
    subtotal DOUBLE,
    taxAmount DOUBLE,
    tipAmount DOUBLE,
    total DOUBLE,
    PRIMARY KEY (sessionID),
    FOREIGN KEY (sessionID) REFERENCES BillSession(sessionID)
);

CREATE TABLE IF NOT EXISTS ShareService (
    serviceID VARCHAR(255) PRIMARY KEY,
    participantID VARCHAR(255),
    FOREIGN KEY (participantID) REFERENCES Participant(participantID)
);

CREATE TABLE IF NOT EXISTS BillSession_Participant (
    sessionID VARCHAR(255),
    participantID VARCHAR(255),
    PRIMARY KEY (sessionID, participantID),
    FOREIGN KEY (sessionID) REFERENCES BillSession(sessionID),
    FOREIGN KEY (participantID) REFERENCES Participant(participantID)
);

CREATE TABLE IF NOT EXISTS Item_Participant (
    ItemID VARCHAR(255),
    participantID VARCHAR(255),
    PRIMARY KEY (ItemID, participantID),
    FOREIGN KEY (ItemID) REFERENCES Item(ItemID),
    FOREIGN KEY (participantID) REFERENCES Participant(participantID)
);