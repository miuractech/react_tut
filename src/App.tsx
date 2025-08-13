import React, { useState } from "react";
import { useForm } from "@mantine/form";
import { Button, TextInput, Title } from "@mantine/core";
import * as yup from "yup";
import { yupResolver } from "mantine-form-yup-resolver";
type addressType = {
  city: string;
  street: string;
  location?: string;
  pincode: number;
};
type fullName = {
  firstName: string;
  middleName?: string;
  lastName?: string;
};

const jhonAddress: addressType = {
  street: "ABC street",
  location: "Vandigate",
  city: "Chidambaram",
  pincode: 608001,
};

type partialInfoType = {
  name: fullName;
  age: number;
  isEligibleToVote: boolean;
  phone: {
    primary: number;
    alternateContacts?: Array<number>;
  };
  currentAddress: addressType;
  permanentAddress: addressType;
  DOB: Date;
};

const userPartialInfo: partialInfoType = {
  name: {
    firstName: "Jhon",
    lastName: "Doe",
  },
  age: 18,
  isEligibleToVote: true,
  phone: {
    primary: 9865321047,
  },
  currentAddress: jhonAddress,
  permanentAddress: jhonAddress,
  DOB: new Date(),
};
const initialAddress: addressType = {
  city: "",
  pincode: 0,
  street: "",
  location: "",
};

export default function App() {
  const form = useForm<partialInfoType>({
    initialValues: {
      age: 0,
      currentAddress: initialAddress,
      DOB: new Date(),
      isEligibleToVote: false,
      name: {
        firstName: "",
        lastName: "",
        middleName: "",
      },
      permanentAddress: initialAddress,
      phone: {
        primary: 0,
        alternateContacts: [],
      },
    },
    validate: yupResolver(
      yup.object({
        name: yup.object({
          firstName: yup
            .string()
            .min(3)
            .max(50)
            .required("first name is required"),
          middleName: yup.string().optional(),
          lastName: yup
            .string()
            .min(2)
            .max(50)
            .required("last name is compulsory"),
        }),
        age: yup.number().min(0).max(120).required(),
        phone: yup.object({
          primary: yup.number().required(),
          alternateContacts: yup.array(yup.number()).optional(),
        }),
        currentAddress: yup.object({
          street: yup.string().required(),
          location: yup.string().required(),
          city: yup.string().required(),
          pincode: yup.number().required(),
        }),
        permanentAddress: yup.object({
          street: yup.string().required(),
          location: yup.string().required(),
          city: yup.string().required(),
          pincode: yup.number().required(),
        }),
        DOB: yup.date().required(),
        isEligibleToVote: yup.boolean().required(),
      })
    ),
  });
  return (
    <div className="p-8">
      <Title order={4}>Form</Title>
      <form
        onSubmit={form.onSubmit((finalValues) => {
          console.log(finalValues);
        })}
      >
        <TextInput
          label="First Name"
          type="text"
          {...form.getInputProps("name.firstName")}
        />
        <TextInput
          label="middle Name"
          type="text"
          {...form.getInputProps("name.middleName")}
        />
        <TextInput
          label="Last Name"
          type="text"
          {...form.getInputProps("name.lastName")}
        />
        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
}
