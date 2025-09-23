import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("SimpleStorage", () => {
  it("Should retrieve the initial value of 0", async () => {
    const simpleStorage = await ethers.deployContract("SimpleStorage");
    const storedValue = await simpleStorage.retrieve();
    expect(storedValue).to.equal(0n);
  });

  it("Should store and retrieve the updated value", async () => {
    const simpleStorage = await ethers.deployContract("SimpleStorage");
    const tx = await simpleStorage.store(100);
    await tx.wait();
    const storedValue = await simpleStorage.retrieve();
    expect(storedValue).to.equal(100n);
  });

  it("Should retrieve the initial value of 0 people", async () => {
    const simpleStorage = await ethers.deployContract("SimpleStorage");
    const peopleCount = simpleStorage.people.length;
    expect(peopleCount).to.equal(0n);
  });

  it("Should add a person and retrieve their data", async () => {
    const simpleStorage = await ethers.deployContract("SimpleStorage");
    const tx = await simpleStorage.addPerson("Alice", 42);
    await tx.wait();
    const person = await simpleStorage.people(0);
    expect(person.name).to.equal("Alice");
    expect(person.favoriteNumber).to.equal(42n);
  });
});
